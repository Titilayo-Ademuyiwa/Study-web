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
       <form @submit.prevent ="submitFirstName">
        <div class="form-style">
          <div><input
            class="name" type="text" placeholder="first-name" v-model="firstName"></div>
            <br/>
          <div><button type ="submit" class="btn">enter</button></div>
        </div>
       </form>
    </div>
</template>

<style scoped>
    .show-form{
        min-height: 100vh;
    }
    .form-style{
        position: fixed;
        border:10vh,solid,red;
        height: fit-content;
        width: fit-content;
        top: 40%;
        left: 50%;
        transform: translate(-50%);
        text-align: center;
    }
    .btn{
        border: 1px,solid,white;
        background: white;
    }
    .name{
        border: none;
        outline: none;
        box-shadow: none;
    }
</style>
