<script>

export default{
    name : "FirstPage",
    data(){
        return{
            firstName:""
        };
    },
    methods:{
        submitFirstName(){
            if(this.firstName.trim() === ""){
                alert("no name");
                return;
            }
            this.$emit("firstname-submitted", this.firstName);
            }
        }
    };
   
</script>

<template>
    <div class="show-form">
       <form  @submit.prevent ="submitFirstName"  class="app">
          <div><input type="text" placeholder="first-name" v-model="firstName"></div>
          <div><button type ="submit">enter</button></div>
       </form>
    </div>
</template>

<style scoped>
</style>
