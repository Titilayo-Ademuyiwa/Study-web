<script>

export default{
    name:"FirstPage",
    data(){
        return{
            firstname:"",
            showForm:true,
            showWelcomeMessage:false,
            showSubjects:false
        };
    },
    methods:{
        submit(){
            if(this.firstname.trim()!==""){
                this.showForm = false;
                this.showWelcomeMessage = true;
            }else{
                alert("");
            }
        },
        showSubjectsButton(){
            this.showForm = false;
            this.showWelcomeMessage = false;
            this.showSubjects = true;
        }
    }
};
</script>

<template>
    <div v-if ="showForm">
       <form class="app">
          <div><input type="text" placeholder="first-name" v-model="firstname"></div>
          <div><button @click="submit">enter</button></div>
       </form>
    </div>
    <div v-if = "showWelcomeMessage" class="welcomepage">
        <div>
            Welcome, {{firstname}}
        </div>
        <button @click="showSubjectsButton">SUBJECTS</button>
    </div>
    <div v-if ="showSubjects" class="subjects-container">
        <div class="subject">MATHS</div>
        <div class="subject">CHEM</div>
        <div class="subject">PHY</div>
    </div>
</template>

<style scoped>
</style>
