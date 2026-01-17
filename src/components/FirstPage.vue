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
        <div class="form-style">
          <div><input type="text" placeholder="first-name" v-model="firstName"></div>
          <div><button type ="submit" class="btn">enter</button></div>
        </div>
       </form>
    </div>
</template>

<style scoped>
    .show-form{
        position:relative;
        min-height: 100vh;
        background-image: url('/src/assets/greyson-joralemon-9IBqihqhuHc-unsplash.jpg');
        background-size: cover;
    }
    .show-form::before{
        position: absolute;
        content: '';
        background: black;
        min-height: 100vh;
        opacity: 0.7;
    }
    .form-style{
        position: fixed;
        background: red;
        height: fit-content;
        width: fit-content;
        top: 50%;
        left: 50%;
        transform: translate(-50%,50%);
    }
</style>
